
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-6808,9007199254740992,2147483648,-7109,128,1052971967,1401542916];
FuzzerInjectionPoint(2);
class C3 {

    static n(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = new a6(v1);
FuzzerInjectionPoint(5);
        v7.fill(1.0);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
C3.n("-5", Int32Array);