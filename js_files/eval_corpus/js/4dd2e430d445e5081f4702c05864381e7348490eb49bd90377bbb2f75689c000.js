
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new WeakMap();
FuzzerInjectionPoint(2);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(4);
        const v7 = this.constructor;
FuzzerInjectionPoint(5);
        try { new v7(); } catch (e) {}
FuzzerInjectionPoint(6);
        const t5 = "4993";
FuzzerInjectionPoint(7);
        t5.__proto__ = v2;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v9 = new C3("4993");
FuzzerInjectionPoint(11);
const t10 = v9.constructor;
FuzzerInjectionPoint(12);
new t10();
FuzzerInjectionPoint(13);
new C3();
FuzzerInjectionPoint(14);
function f14() {
FuzzerInjectionPoint(15);
    const v15 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(16);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(17);
        try { v15(); } catch (e) {}
FuzzerInjectionPoint(18);
        const v18 = Array();
FuzzerInjectionPoint(19);
        try { v18.forEach(v18); } catch (e) {}
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f14();
FuzzerInjectionPoint(23);
f14();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(25);
f14.apply();