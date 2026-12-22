package com.nestora.api.property;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {
    private final PropertyRepository repository;
    public PropertyController(PropertyRepository repository){this.repository=repository;}
    @GetMapping public List<Property> all(@RequestParam(defaultValue="") String city,
                                          @RequestParam(defaultValue="") String type) {
        return repository.findByCityContainingIgnoreCaseAndPropertyTypeContainingIgnoreCase(city,type);
    }
    @GetMapping("/{id}") public Property one(@PathVariable Long id){return repository.findById(id).orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND,"Property not found"));}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Property create(@Valid @RequestBody Property property){return repository.save(property);}
    @PutMapping("/{id}") public Property update(@PathVariable Long id,@Valid @RequestBody Property incoming){
        Property p=one(id); p.setTitle(incoming.getTitle()); p.setCity(incoming.getCity()); p.setPropertyType(incoming.getPropertyType());
        p.setPrice(incoming.getPrice()); p.setBedrooms(incoming.getBedrooms()); p.setBathrooms(incoming.getBathrooms());
        p.setAreaSqft(incoming.getAreaSqft()); p.setDescription(incoming.getDescription()); p.setImageUrl(incoming.getImageUrl());
        p.setPanoramaUrl(incoming.getPanoramaUrl()); p.setSellerEmail(incoming.getSellerEmail()); return repository.save(p);
    }
    @DeleteMapping("/{id}") @ResponseStatus(HttpStatus.NO_CONTENT) public void delete(@PathVariable Long id){repository.delete(one(id));}
}
