
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1452717919,268435456,1482413416,-1,9,4294967296];
FuzzerInjectionPoint(2);
const v1 = [-53986,1];
FuzzerInjectionPoint(3);
class C2 {

    static {
FuzzerInjectionPoint(5);
        const v4 = v0 in v1;
FuzzerInjectionPoint(6);
        !v4;
FuzzerInjectionPoint(7);
        let v6;
FuzzerInjectionPoint(8);
        try { v6 = this.m(v4); } catch (e) {}
FuzzerInjectionPoint(9);
        delete this[v6];
FuzzerInjectionPoint(10);
    }

}