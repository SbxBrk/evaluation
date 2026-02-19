
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
0 < 30271;
FuzzerInjectionPoint(2);
const v6 = new Float32Array();
FuzzerInjectionPoint(3);
v6.includes();
FuzzerInjectionPoint(4);
let v9 = {};
FuzzerInjectionPoint(5);
v9--;
FuzzerInjectionPoint(6);
class C11 {

}
FuzzerInjectionPoint(8);
class C12 extends C11 {

    constructor(a14, a15, a16, a17) {
FuzzerInjectionPoint(10);
        const v19 = Symbol.dispose;
FuzzerInjectionPoint(11);
        const v21 = {

            [v19]() {
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(16);
            const v24 = Uint8ClampedArray.__proto__;
FuzzerInjectionPoint(17);
            try { v24(); } catch (e) {}
FuzzerInjectionPoint(18);
            class C26 {

            }
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        super();
FuzzerInjectionPoint(22);
    }

}
FuzzerInjectionPoint(24);
new C12();