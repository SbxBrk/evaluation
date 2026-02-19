
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-65537,-7,46292,-60054,4096,-4096];
FuzzerInjectionPoint(2);
v2[1101] = v2;
FuzzerInjectionPoint(3);
class C3 extends Set {

    constructor(a5, a6) {
FuzzerInjectionPoint(5);
        super(v2);
FuzzerInjectionPoint(6);
        v2[10000] = 40613;
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
new C3(v2, Set);
FuzzerInjectionPoint(10);
new C3(v2, v2);