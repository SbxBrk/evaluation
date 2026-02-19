
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
2 === 2;
FuzzerInjectionPoint(2);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    const t2 = 481;
FuzzerInjectionPoint(4);
    t2["p"] = v4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new Int16Array();
FuzzerInjectionPoint(7);
class C7 {

    static {
FuzzerInjectionPoint(9);
        let v8 = this;
FuzzerInjectionPoint(10);
        v8[9] >>>= 2;
FuzzerInjectionPoint(11);
        for (let v9 = 0; v9 < 25; v9++) {
FuzzerInjectionPoint(12);
            function f12() {
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            class C13 extends f12 {

                [48762];

                p(a15, a16) {
FuzzerInjectionPoint(17);
                    const v17 = %WasmArray();
FuzzerInjectionPoint(18);
                }

                [-65537] = 48762;

                static f;

            }
FuzzerInjectionPoint(22);
            new C13();
FuzzerInjectionPoint(23);
            function f21(a22, a23, a24) {
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            function f26(a27, a28) {
FuzzerInjectionPoint(26);
                a28--;
FuzzerInjectionPoint(27);
                v8 = Float32Array;
FuzzerInjectionPoint(28);
                a27 | a28;
FuzzerInjectionPoint(29);
                a28 + a28;
FuzzerInjectionPoint(30);
                const v32 = { [a27]: a27, [WeakSet]: a28, b: Float32Array };
FuzzerInjectionPoint(31);
                v32[0] = v32;
FuzzerInjectionPoint(32);
            }
FuzzerInjectionPoint(33);
            try { f26(f21); } catch (e) {}
FuzzerInjectionPoint(34);
            v8 + v9;
FuzzerInjectionPoint(35);
        }
FuzzerInjectionPoint(36);
    }

}