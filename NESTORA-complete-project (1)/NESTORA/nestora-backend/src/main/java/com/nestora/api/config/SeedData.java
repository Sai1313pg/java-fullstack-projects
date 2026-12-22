package com.nestora.api.config;

import com.nestora.api.property.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.math.BigDecimal;

@Configuration
public class SeedData {
    @Bean CommandLineRunner seedProperties(PropertyRepository repo) {
        return args -> {
            if (repo.count() > 0) return;
            repo.save(make("The Willow Residence","Bengaluru","Villa","24500000",4,3,2800,
                "Contemporary residence with spacious interiors and natural light.","https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200"));
            repo.save(make("The Ivory Apartment","Hyderabad","Apartment","12500000",3,2,1850,
                "Refined modern apartment with comfortable living spaces.","https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"));
            repo.save(make("The Palm Villa","Goa","Villa","31000000",4,4,3200,
                "Relaxed luxury villa with generous living spaces.","https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200"));
        };
    }
    private Property make(String title,String city,String type,String price,int beds,int baths,double area,String description,String image){
        Property p=new Property(); p.setTitle(title); p.setCity(city); p.setPropertyType(type); p.setPrice(new BigDecimal(price));
        p.setBedrooms(beds); p.setBathrooms(baths); p.setAreaSqft(area); p.setDescription(description); p.setImageUrl(image); p.setVerified(false); return p;
    }
}
