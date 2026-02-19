
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    v5.h = v5;
FuzzerInjectionPoint(7);
    let v6 = [-5.0,-1000000000.0,-5.0,-4.94464798038672e+307,33.87806942460543,-0.0,1000.0,-1000000000.0,-194.7794671137351];
FuzzerInjectionPoint(8);
    const v8 = new Int16Array();
FuzzerInjectionPoint(9);
    function f9() {
FuzzerInjectionPoint(10);
        let v10 = /a\S/dvy;
FuzzerInjectionPoint(11);
        ({"length":v10,...v6} = v8);
FuzzerInjectionPoint(12);
        const v11 = { maxByteLength: v10 };
FuzzerInjectionPoint(13);
        return v8;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f9();
FuzzerInjectionPoint(16);
    f9();
FuzzerInjectionPoint(17);
    %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(18);
    f9();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
f3();