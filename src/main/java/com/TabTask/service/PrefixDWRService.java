package com.TabTask.service;

import com.TabTask.dao.PrefixDAO;
import com.TabTask.model.Prefix;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service("prefixDWRService")
@Transactional
public class PrefixDWRService {

    @Autowired
    private PrefixDAO dao;

    public void addPrefix(String prefix,
                          String gender,
                          String prefOf) {

        Prefix p = new Prefix();
        p.setPrefix(prefix);
        p.setGender(gender);
        p.setPrefOf(prefOf);

        dao.save(p);
    }

    public List<Prefix> listPrefixes() {
        return dao.getAll();
    }

    public void deletePrefix(int id) {
        dao.delete(id);
    }

    public void updatePrefix(int id,
                             String prefix,
                             String gender,
                             String prefOf) {

        Prefix p = new Prefix();
        p.setId(id);
        p.setPrefix(prefix);
        p.setGender(gender);
        p.setPrefOf(prefOf);

        dao.update(p);
    }
}
