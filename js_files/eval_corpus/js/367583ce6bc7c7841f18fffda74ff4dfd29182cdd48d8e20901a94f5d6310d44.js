
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [6.986102478352743e+306,-5.551858507514538,0.6195010183987569,875509.2266114573,0.5968858926905297,-4.707830681530497e+307];
FuzzerInjectionPoint(2);
const v4 = [-9];
FuzzerInjectionPoint(3);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(5);
        const v9 = this.constructor;
FuzzerInjectionPoint(6);
        try { v9("object", "e"); } catch (e) {}
FuzzerInjectionPoint(7);
        const v11 = typeof "object";
FuzzerInjectionPoint(8);
        v11.trimLeft();
FuzzerInjectionPoint(9);
        v11 === "object";
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
C5.g = C5;
FuzzerInjectionPoint(13);
C5.length;
FuzzerInjectionPoint(14);
const v16 = new C5(v4, "object");
FuzzerInjectionPoint(15);
v16.length;
FuzzerInjectionPoint(16);
const v18 = v16.constructor;
FuzzerInjectionPoint(17);
try { new v18(v2, v2); } catch (e) {}
FuzzerInjectionPoint(18);
function f20() {
FuzzerInjectionPoint(19);
    let v21 = -663532.7850352083;
FuzzerInjectionPoint(20);
    v21++;
FuzzerInjectionPoint(21);
    const v23 = ~v21;
FuzzerInjectionPoint(22);
    v23 != v23;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f20();
FuzzerInjectionPoint(25);
f20();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(27);
f20();