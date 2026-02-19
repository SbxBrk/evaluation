
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2139;
FuzzerInjectionPoint(2);
class C4 {

    static #c;

    static {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
class C6 extends C4 {

}
FuzzerInjectionPoint(9);
new C6();
FuzzerInjectionPoint(10);
const v8 = { type: "b" };
FuzzerInjectionPoint(11);
class C9 {

}
FuzzerInjectionPoint(13);
const v11 = new Int8Array(1293);
FuzzerInjectionPoint(14);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(15);
    const v13 = new Float64Array();
FuzzerInjectionPoint(16);
    const v23 = {

        valueOf() {
FuzzerInjectionPoint(18);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(19);
            +v13;
FuzzerInjectionPoint(20);
            const v19 = -19770 + v1;
FuzzerInjectionPoint(21);
            Math.random();
FuzzerInjectionPoint(22);
            v1++;
FuzzerInjectionPoint(23);
            v19 - v19;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    v23.valueOf();
FuzzerInjectionPoint(27);
    v11.join();
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
class C26 extends C9 {

}
FuzzerInjectionPoint(31);
let v27 = new WebAssembly.Global({ value: "i32", mutable: true }, -401581884);