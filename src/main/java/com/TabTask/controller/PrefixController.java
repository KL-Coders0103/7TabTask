package com.TabTask.controller;

import com.TabTask.model.Prefix;
import com.TabTask.service.PrefixService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/prefix")
public class PrefixController {

    @Autowired
    private PrefixService service;

    @GetMapping
    public List<Prefix> getAll() {
        return service.listPrefixes();
    }

    @PostMapping
    public String create(@RequestBody Prefix prefix) {
        service.addPrefix(prefix);
        return "Created";
    }

    @PutMapping("/{id}")
    public String update(@PathVariable int id,
                         @RequestBody Prefix prefix) {
        service.updatePrefix(id, prefix);
        return "Updated";
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id) {
        service.deletePrefix(id);
        return "Deleted";
    }
}
