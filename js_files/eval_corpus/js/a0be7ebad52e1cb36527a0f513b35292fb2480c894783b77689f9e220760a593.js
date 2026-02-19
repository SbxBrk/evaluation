
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4,-268435456,268435441,-51736,4096,-2147483649,1461168691,-12,2147483647];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function F5() {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.b = 268435456;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C8 extends F5 {

    }
FuzzerInjectionPoint(9);
    const v9 = new C8();
FuzzerInjectionPoint(10);
    v9.toJSON = v0;
FuzzerInjectionPoint(11);
    JSON.toJSON = v9;
FuzzerInjectionPoint(12);
    const v11 = JSON.stringify(JSON);
FuzzerInjectionPoint(13);
    JSON.parse(v11);
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();