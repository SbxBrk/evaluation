
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
({}).constructor.seal(v1);
FuzzerInjectionPoint(3);
const v6 = [-32251,-32251,-32251,-32251,-32251];
FuzzerInjectionPoint(4);
class C7 {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(6);
        a11[536870912] **= a10;
FuzzerInjectionPoint(7);
        v6.__proto__ = v1;
FuzzerInjectionPoint(8);
        v6.concat();
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C7(-32251, -32251, v6);