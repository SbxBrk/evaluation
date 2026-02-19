
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.793965265988568];
FuzzerInjectionPoint(2);
this.d = v0;
FuzzerInjectionPoint(3);
delete this.d;
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    ({}).constructor.freeze(a7);
FuzzerInjectionPoint(6);
    return v0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4(f4, "undefined", this);
FuzzerInjectionPoint(9);