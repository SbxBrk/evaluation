
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
v0[7] |= -13;
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
function f4() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
let v5 = 255;
FuzzerInjectionPoint(9);
class C7 {

    static {
FuzzerInjectionPoint(11);
        class C9 {

        }
FuzzerInjectionPoint(13);
        function f10(a11, a12) {
FuzzerInjectionPoint(14);
            const v19 = {

                set h(a15) {
FuzzerInjectionPoint(16);
                },

                [-44937n](a17, a18) {
FuzzerInjectionPoint(18);
                },

            };
FuzzerInjectionPoint(20);
            f4 = f10;
FuzzerInjectionPoint(21);
            C9[2317002839];
FuzzerInjectionPoint(22);
            a12 ?? a12;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v24 = new Uint8Array(255);
FuzzerInjectionPoint(25);
        v24.find(f10);
FuzzerInjectionPoint(26);
        Object.defineProperty({ execution: "sync", type: "major" }, "flavor", { writable: true, configurable: true, value: "major" });
FuzzerInjectionPoint(27);
        gc();
FuzzerInjectionPoint(28);
        Math.log(v5--);
FuzzerInjectionPoint(29);
    }

}