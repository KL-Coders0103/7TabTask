package com.TabTask.controller;

import com.TabTask.service.CronService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/scheduler")
public class CronController {

    @Autowired
    private CronService service;

    @PostMapping("/seconds")
    public String seconds(@RequestParam int sec) {

        String cron = "*/" + sec + " * * * * *";

        service.start(cron);

        return "Job scheduled every " + sec + " seconds";
    }

    @PostMapping("/stop")
    public String stop() {

        service.stop();
        return "Job stopped";
    }

    @GetMapping("/logs")
    public List<String> logs() {

        return service.getLogs();
    }

    @PostMapping("/clearLogs")
    public String clearLogs() {

        service.clearLogs();
        return "Logs cleared";
    }
}
