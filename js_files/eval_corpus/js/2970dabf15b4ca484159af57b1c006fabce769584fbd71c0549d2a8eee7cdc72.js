
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
({}).constructor.freeze(v0);
FuzzerInjectionPoint(3);
const v5 = [-32251,-32251,-32251,-32251];
FuzzerInjectionPoint(4);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(6);
        a10[536870912] **= a9;
FuzzerInjectionPoint(7);
        v5.__proto__ = v0;
FuzzerInjectionPoint(8);
        v5.concat();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C6(-32251, -32251, v5);