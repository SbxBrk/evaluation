
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f4.h = f4;
FuzzerInjectionPoint(6);
undefined ?? undefined;
FuzzerInjectionPoint(7);
[];
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    const v16 = {

        set e(a12) {
FuzzerInjectionPoint(11);
            super.setSeconds(a12, 0, C1);
FuzzerInjectionPoint(12);
        },

        valueOf() {
FuzzerInjectionPoint(14);
            try { this.reverse(); } catch (e) {}
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    const v17 = v16.valueOf(v16);
FuzzerInjectionPoint(18);
    let v18;
FuzzerInjectionPoint(19);
    try { v18 = v17.entries(); } catch (e) {}
FuzzerInjectionPoint(20);
    v18 ?? v18;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
for (let v20 = 0; v20 < 100; v20++) {
FuzzerInjectionPoint(23);
    f10();
FuzzerInjectionPoint(24);
}