
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1551875974,-2147483649,-580120296,268435439];
FuzzerInjectionPoint(2);
const v1 = [v0,v0,v0];
FuzzerInjectionPoint(3);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(5);
        this.length = a8;
FuzzerInjectionPoint(6);
        const v10 = [];
FuzzerInjectionPoint(7);
        Reflect.apply(v1.includes, this, v10);
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C4(v0, -536870912, 4294967296);