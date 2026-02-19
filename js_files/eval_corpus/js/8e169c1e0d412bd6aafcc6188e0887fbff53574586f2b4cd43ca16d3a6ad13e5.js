
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
const v4 = new C3();
FuzzerInjectionPoint(6);
const v5 = C3.toLocaleString;
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    a8 | a8;
FuzzerInjectionPoint(9);
    const v11 = a8?.constructor;
FuzzerInjectionPoint(10);
    try { v11.asIntN(v5, v11); } catch (e) {}
FuzzerInjectionPoint(11);
    try { v11(); } catch (e) {}
FuzzerInjectionPoint(12);
    a8.d = a8;
FuzzerInjectionPoint(13);
    let v14 = a9 / a9;
FuzzerInjectionPoint(14);
    v14--;
FuzzerInjectionPoint(15);
    const v18 = {

        ...a8,

        set b(a17) {
FuzzerInjectionPoint(18);
        },

        [a8]: a9,

        c: a8,

        a: 12n,

        __proto__: C0,

    };
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f6(12n, 12n);
FuzzerInjectionPoint(26);
f6(12n, C3, 151856190n);
FuzzerInjectionPoint(27);
for (let v21 = 0; v21 < 5; v21++) {
FuzzerInjectionPoint(28);
    let v22 = 0;
FuzzerInjectionPoint(29);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(30);
        const v25 = new Proxy(v4, { defineProperty: f6 });
FuzzerInjectionPoint(31);
        v25.d = v25;
FuzzerInjectionPoint(32);
        v22++;
FuzzerInjectionPoint(33);
        let v27 = 9;
FuzzerInjectionPoint(34);
        const v28 = v27--;
FuzzerInjectionPoint(35);
        v28 / v28;
FuzzerInjectionPoint(36);
        v22 < v27;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
}