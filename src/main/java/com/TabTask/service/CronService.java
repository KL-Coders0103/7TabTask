package com.TabTask.service;

import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ScheduledFuture;

@Service
public class CronService {

    private final ThreadPoolTaskScheduler scheduler;
    private ScheduledFuture<?> future;

    private final List<String> logs = new ArrayList<>();

    public CronService() {
        scheduler = new ThreadPoolTaskScheduler();
        scheduler.initialize();
    }

    public void start(String cron) {

        stop();

        future = scheduler.schedule(() -> {

            String msg = "JOB RUNNING at: "
                    + new java.util.Date();

            System.out.println(msg);
            logs.add(msg);

        }, new CronTrigger(cron));
    }

    public void stop() {
        if (future != null)
            future.cancel(true);
    }


    public List<String> getLogs() {
        return logs;
    }

    public void clearLogs() {
        logs.clear();
    }
}
