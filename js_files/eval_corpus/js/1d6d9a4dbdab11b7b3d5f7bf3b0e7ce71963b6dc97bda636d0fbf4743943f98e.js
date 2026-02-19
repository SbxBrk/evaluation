
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1e-15,906.3820157808566,1000000.0,-19504.868524338817,-2.7967137025373567,-4.514949428413207]).keys();
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    a4.next = f3;
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, "d", { set: f3 });
FuzzerInjectionPoint(8);
v2.d = v1;
FuzzerInjectionPoint(9);