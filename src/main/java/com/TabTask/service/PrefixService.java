package com.TabTask.service;

import java.util.List;

import com.TabTask.dao.PrefixDAO;
import com.TabTask.model.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


@Service("prefixService")
public class PrefixService {

    @Autowired
    private PrefixDAO dao;

    public void addPrefix(Prefix p) {
        dao.save(p);
    }

    public List<Prefix> listPrefixes() {
        return dao.getAll();
    }

    public void deletePrefix(int id) {
        dao.delete(id);
    }

    public void updatePrefix(int id, Prefix p) {
        p.setId(id);
        dao.update(p);
    }
}



