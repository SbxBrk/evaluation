
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
    try { ("toSorted").match(v2); } catch (e) {}
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(8);
        class C10 {

            o(a12) {
FuzzerInjectionPoint(10);
                function f13() {
FuzzerInjectionPoint(11);
                    return a12;
FuzzerInjectionPoint(12);
                }
FuzzerInjectionPoint(13);
                Object.defineProperty(this, Symbol.toPrimitive, { value: f13 });
FuzzerInjectionPoint(14);
                const t13 = "name";
FuzzerInjectionPoint(15);
                t13[this] **= a12;
FuzzerInjectionPoint(16);
            }

        }
FuzzerInjectionPoint(18);
        const v16 = new C10();
FuzzerInjectionPoint(19);
        try { v16.o(a7, a8, 1073741824); } catch (e) {}
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
new C5(1073741824, C0);