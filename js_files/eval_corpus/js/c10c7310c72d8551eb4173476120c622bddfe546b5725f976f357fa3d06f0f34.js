
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    #c;

    constructor(a3) {
FuzzerInjectionPoint(4);
        a3.#c;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { new C1(8n); } catch (e) {}
FuzzerInjectionPoint(8);
const v7 = [268435439];
FuzzerInjectionPoint(9);
v7[0] = v7;
FuzzerInjectionPoint(10);
new BigUint64Array(v7);