
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-Infinity,-659.6782766986457,4.2402195093541764e+307,-4.19587123372156,-1000000000.0,-2.220446049250313e-16,-73.25330506168598,4.932798282658288e+307,0.24480779897038263,1000000000.0];
FuzzerInjectionPoint(2);
const v2 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    return -4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v2.toString = f3;
FuzzerInjectionPoint(7);
v1.toLocaleString().localeCompare(v2);
FuzzerInjectionPoint(8);