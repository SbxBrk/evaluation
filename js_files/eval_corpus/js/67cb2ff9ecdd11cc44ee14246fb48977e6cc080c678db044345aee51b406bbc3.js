
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

    2 = -9223372036854775808;

}
FuzzerInjectionPoint(4);
const v3 = new C2();
FuzzerInjectionPoint(5);
const v5 = [-32251,-32251];
FuzzerInjectionPoint(6);
class C6 {

    constructor(a8, a9, a10) {
FuzzerInjectionPoint(8);
        a10[536870912] **= a8;
FuzzerInjectionPoint(9);
        v5.__proto__ = v3;
FuzzerInjectionPoint(10);
        v5.concat();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C6(-32251, -32251, v5);