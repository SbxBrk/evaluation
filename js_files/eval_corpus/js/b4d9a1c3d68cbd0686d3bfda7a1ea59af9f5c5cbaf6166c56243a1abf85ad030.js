
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9223372036854775807,-9223372036854775808,4294967296,-65537,-10,14,-536870912,-1417553406];
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(4);
        JSON.stringify(JSON, C1, a3);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { new C1(v0); } catch (e) {}