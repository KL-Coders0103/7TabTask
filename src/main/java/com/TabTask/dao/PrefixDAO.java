package com.TabTask.dao;

import com.TabTask.model.Prefix;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Repository
@Transactional
public class PrefixDAO {

    @Autowired
    private SessionFactory sessionFactory;

    private Session getSession() {
        return sessionFactory.getCurrentSession();
    }

    public void save(Prefix prefix) {
        getSession().save(prefix);
    }

    public List<Prefix> getAll() {
        return getSession()
                .createQuery("from Prefix", Prefix.class)
                .list();
    }

    public Prefix getById(int id) {
        return getSession().get(Prefix.class, id);
    }

    public void delete(int id) {
        Prefix p = getSession().get(Prefix.class, id);
        if (p != null) getSession().delete(p);
    }

    public void update(Prefix prefix) {
        getSession().update(prefix);
    }

}