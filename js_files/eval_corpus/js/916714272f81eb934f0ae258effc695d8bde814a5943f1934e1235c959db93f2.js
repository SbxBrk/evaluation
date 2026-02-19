
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F1() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.f = v0;
FuzzerInjectionPoint(5);
    this.b = v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v3 = new F1();
FuzzerInjectionPoint(8);
const v6 = Array(3038);
FuzzerInjectionPoint(9);
v6.fill(v3);
FuzzerInjectionPoint(10);
JSON.stringify(v6);
FuzzerInjectionPoint(11);