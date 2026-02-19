
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1e-15,646.3763359711004,-1e-15,-1000000000.0,0.4260356469457214,-5.980583245907436,-2.0,-9.471286737353397,865.7145508523545];
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    Math.exp(1000.0);
FuzzerInjectionPoint(4);
    return Math;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v1.constructor = f2;
FuzzerInjectionPoint(7);
const t6 = v1.constructor;
FuzzerInjectionPoint(8);
t6();
FuzzerInjectionPoint(9);