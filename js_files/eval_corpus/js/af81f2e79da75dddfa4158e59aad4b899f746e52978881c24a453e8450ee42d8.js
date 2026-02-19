
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
const v3 = new Proxy(v0, v1);
FuzzerInjectionPoint(4);
v3.pop(v1, v3);
FuzzerInjectionPoint(5);
const v7 = ({}).constructor.freeze(v0);
FuzzerInjectionPoint(6);
const v9 = [v7,v7,v7,v7,v7];
FuzzerInjectionPoint(7);
class C10 {

    constructor(a12, a13, a14) {
FuzzerInjectionPoint(9);
        a14[536870912] **= a13;
FuzzerInjectionPoint(10);
        v9.__proto__ = v0;
FuzzerInjectionPoint(11);
        v9.concat();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C10(-32251, -32251, v9);