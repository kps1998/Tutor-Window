package dev.portfolio.tutorwindow;

import android.os.SystemClock;
import android.view.ViewGroup;
import android.webkit.WebView;
import androidx.test.core.app.ActivityScenario;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import org.junit.Test;
import org.junit.runner.RunWith;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;
import static org.junit.Assert.assertNotNull;
import static org.junit.Assert.fail;

@RunWith(AndroidJUnit4.class)
public final class DirectoryTest {
    private String evaluate(ActivityScenario<DirectoryActivity> screen, String expression) throws Exception {
        ArrayBlockingQueue<String> values = new ArrayBlockingQueue<>(1);
        screen.onActivity(activity -> {
            ViewGroup content = activity.findViewById(android.R.id.content);
            WebView directory = (WebView) content.getChildAt(0);
            directory.evaluateJavascript(expression, values::offer);
        });
        String value = values.poll(5, TimeUnit.SECONDS);
        assertNotNull("WebView did not return a result", value);
        return value;
    }

    private void waitFor(ActivityScenario<DirectoryActivity> screen, String expression) throws Exception {
        long deadline = SystemClock.elapsedRealtime() + 10000;
        do {
            if ("true".equals(evaluate(screen, expression))) return;
            SystemClock.sleep(100);
        } while (SystemClock.elapsedRealtime() < deadline);
        fail("Directory never reached expected state: " + expression);
    }

    @Test public void shortlistSurvivesActivityRecreationAndFiltersRespectTheFullHour() throws Exception {
        try (ActivityScenario<DirectoryActivity> screen = ActivityScenario.launch(DirectoryActivity.class)) {
            waitFor(screen, "document.querySelectorAll('#results article').length > 0");
            evaluate(screen, "localStorage.removeItem('shortlist')");
            screen.recreate();
            waitFor(screen, "document.querySelectorAll('#results article').length > 0");
            evaluate(screen, "document.querySelector('#subject').value='Mathematics';" +
                    "document.querySelector('#time').value='17:01';" +
                    "document.querySelector('#time').dispatchEvent(new Event('input',{bubbles:true}))");
            waitFor(screen, "document.querySelectorAll('#results article').length===1 && " +
                    "document.querySelector('#results h3').textContent==='Ines Soto'");
            evaluate(screen, "document.querySelector('#results button').click()");
            screen.recreate();
            waitFor(screen, "document.querySelector('#saved button')?.textContent==='Remove Ines Soto'");
        }
    }
}
