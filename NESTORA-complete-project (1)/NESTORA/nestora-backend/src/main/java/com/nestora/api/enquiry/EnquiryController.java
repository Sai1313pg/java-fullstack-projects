package com.nestora.api.enquiry;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController @RequestMapping("/api/enquiries")
public class EnquiryController {
    private final EnquiryRepository repository;
    public EnquiryController(EnquiryRepository repository){this.repository=repository;}
    @PostMapping @ResponseStatus(HttpStatus.CREATED) public Enquiry create(@Valid @RequestBody Enquiry enquiry){return repository.save(enquiry);}
    // Admin inbox endpoint. Protect this endpoint with authentication before public deployment.
    @GetMapping public List<Enquiry> all(){return repository.findAll();}
}
