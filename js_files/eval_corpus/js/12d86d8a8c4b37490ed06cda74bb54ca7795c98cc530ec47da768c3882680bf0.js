
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v3 = [];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v9 = {

        [v3]: 3.0,

        __proto__: v3,

        valueOf() {
FuzzerInjectionPoint(9);
            const v6 = this.reverse(C1, this, 3.0);
FuzzerInjectionPoint(10);
            try { v6.with(C1, C1); } catch (e) {}
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v10 = v9.valueOf(v9, v9, v9, 3.0, C1);
FuzzerInjectionPoint(14);
    try { v10.entries(); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
for (let v12 = 0; v12 < 100; v12++) {
FuzzerInjectionPoint(17);
    f4();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
--C1;