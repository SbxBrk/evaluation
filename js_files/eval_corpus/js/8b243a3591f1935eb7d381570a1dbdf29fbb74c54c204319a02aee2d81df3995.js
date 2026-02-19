
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741825,-2147483649,1073741823,4294967296,446195852,-9,4,2147483647,7];
FuzzerInjectionPoint(2);
class C3 extends Array {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        super(150);
FuzzerInjectionPoint(5);
        this.indexOf(v0, 150);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
new C3();