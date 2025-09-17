const BASE_URL = 'https://fisdemoprojects.com/engineering-web-app/api';

const APIS = {
  login: `${BASE_URL}/login`,
  register: `${BASE_URL}/register`,
  tasks:`${BASE_URL}/tasks`,
  clients:`${BASE_URL}/clients`,
  resources:`${BASE_URL}/resources`,
  companies:`${BASE_URL}/companies`,
  projects:`${BASE_URL}/projects`,
  servicesData:`${BASE_URL}/servicesData`,
  resourcesData:`${BASE_URL}/project-resources`,
  fetchcompanies:`${BASE_URL}/fetch-companies`,
  expenses:`${BASE_URL}/expenses`,
  schedules:`${BASE_URL}/schedules`,
  role:`${BASE_URL}/dropdown-list/role`,
  professionalservices:`${BASE_URL}/dropdowns/service/professional`,
  designations:`${BASE_URL}/dropdown-list/designations`,
  fieldservices:`${BASE_URL}/dropdowns/service/field`,
  pto:`${BASE_URL}/dropdown-list/pto`,
  taskmanagers:`${BASE_URL}/dropdown-list/task managers`,
  tasktype:`${BASE_URL}/dropdowns/task-list`,
  dropdownclients:`${BASE_URL}/dropdowns/client`,
  dropdownprojects:`${BASE_URL}/dropdowns/project`,
};

export default APIS;
