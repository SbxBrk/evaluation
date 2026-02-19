
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = new Int32Array();
FuzzerInjectionPoint(4);
const v5 = new Uint32Array();
FuzzerInjectionPoint(5);
const v6 = new Float32Array(v5, v5, Int32Array);
FuzzerInjectionPoint(6);
function f7(a8, a9) {
FuzzerInjectionPoint(7);
    a8.length;
FuzzerInjectionPoint(8);
    function f12() {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new Uint32Array();
FuzzerInjectionPoint(11);
    function f15() {
FuzzerInjectionPoint(12);
        const v16 = {};
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    function f17(a18, a19, a20) {
FuzzerInjectionPoint(15);
        const v25 = {

            n(a22, a23, a24) {
FuzzerInjectionPoint(17);
            },

        };
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    function f26(a27, a28, a29, a30) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v32 = {

        get f() {
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    function f33(a34, a35, a36, a37) {
FuzzerInjectionPoint(27);
        const v38 = {};
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f40(a41) {
FuzzerInjectionPoint(30);
        const v48 = {

            m(a43, a44, a45) {
FuzzerInjectionPoint(32);
                for (const v46 of a45) {
FuzzerInjectionPoint(33);
                    function f47() {
FuzzerInjectionPoint(34);
                    }
FuzzerInjectionPoint(35);
                }
FuzzerInjectionPoint(36);
            },

        };
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    function f49(a50, a51) {
FuzzerInjectionPoint(40);
        const v52 = {};
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f7(v2);
FuzzerInjectionPoint(44);
f7(v5);
FuzzerInjectionPoint(45);
class C55 {

    constructor(a57, a58) {
FuzzerInjectionPoint(47);
        this.e(v6);
FuzzerInjectionPoint(48);
        %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(49);
        f7(this);
FuzzerInjectionPoint(50);
    }

    e = f7;

}
FuzzerInjectionPoint(53);
new C55();