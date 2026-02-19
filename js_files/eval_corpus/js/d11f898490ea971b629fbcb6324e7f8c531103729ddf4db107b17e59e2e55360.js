
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
const v4 = [];
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    const v9 = {

        [v4]: 3.0,

        ...C3,

        __proto__: v4,

        valueOf() {
FuzzerInjectionPoint(13);
            this.reverse();
FuzzerInjectionPoint(14);
            const t0 = "dNd";
FuzzerInjectionPoint(15);
            t0[2699094064] -= v4;
FuzzerInjectionPoint(16);
            return v1;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    const v10 = v9.valueOf(v9, v9, v9, 3.0, v1);
FuzzerInjectionPoint(20);
    try { v10.entries(v10, v10, v9, v10); } catch (e) {}
FuzzerInjectionPoint(21);
    return v10;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
for (let v12 = 0; v12 < 100; v12++) {
FuzzerInjectionPoint(24);
    f5();
FuzzerInjectionPoint(25);
}