
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    valueOf(a4, a5) {
FuzzerInjectionPoint(3);
        const t2 = this?.constructor;
FuzzerInjectionPoint(4);
        t2();
FuzzerInjectionPoint(5);
        a5 ?? a5;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v9 = new C2();
FuzzerInjectionPoint(9);
function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
    const t9 = a13.constructor;
FuzzerInjectionPoint(11);
    const v16 = new t9();
FuzzerInjectionPoint(12);
    try { v16.valueOf(a14, C2); } catch (e) {}
FuzzerInjectionPoint(13);
    return -45021n;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f11(-45021n, v9);
FuzzerInjectionPoint(16);
f11(12n, C2);
FuzzerInjectionPoint(17);
for (let v20 = 0; v20 < 5; v20++) {
FuzzerInjectionPoint(18);
    let v21 = 0;
FuzzerInjectionPoint(19);
    for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(20);
        const v22 = { defineProperty: f11, setPrototypeOf: f11 };
FuzzerInjectionPoint(21);
        v22.setPrototypeOf(v22, v22);
FuzzerInjectionPoint(22);
        try { Proxy(); } catch (e) {}
FuzzerInjectionPoint(23);
        const v25 = new Proxy(v9, v22);
FuzzerInjectionPoint(24);
        v25.d = v25;
FuzzerInjectionPoint(25);
        v21++;
FuzzerInjectionPoint(26);
        const v28 = v21 < 9;
FuzzerInjectionPoint(27);
        v28 || v28;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}