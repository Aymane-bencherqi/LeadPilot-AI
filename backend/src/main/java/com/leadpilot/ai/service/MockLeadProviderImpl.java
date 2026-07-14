package com.leadpilot.ai.service;

import com.leadpilot.ai.dto.LeadDTO;
import org.springframework.stereotype.Service;
import org.springframework.context.annotation.Profile;

import java.util.ArrayList;
import java.util.List;

@Service
@Profile("mock")
public class MockLeadProviderImpl implements LeadProvider {
    @Override
    public List<LeadDTO> searchLeads(String product, String industry, String location) {
        List<LeadDTO> leads = new ArrayList<>();
        for (int i = 1; i <= 10; i++) {
            leads.add(LeadDTO.builder()
                    .id((long) i)
                    .companyName("Mock " + industry + " Co " + i)
                    .website("https://mock" + i + ".com")
                    .city(location)
                    .industry(industry)
                    .shortDescription("A leading " + industry + " provider in " + location + ".")
                    .build());
        }
        return leads;
    }
}
