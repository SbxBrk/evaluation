
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = { g: 560.3774706720455, b: a5, ...a5 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f3();
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
new Float64Array();
FuzzerInjectionPoint(7);
const v15 = this.console;
FuzzerInjectionPoint(8);
const v16 = v15.profile();
FuzzerInjectionPoint(9);
function f17() {
FuzzerInjectionPoint(10);
    const v18 = [11,-46062,11,8402];
FuzzerInjectionPoint(11);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(12);
        v19 || v19;
FuzzerInjectionPoint(13);
        function f21() {
FuzzerInjectionPoint(14);
            function f22() {
FuzzerInjectionPoint(15);
                return f22;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            f22();
FuzzerInjectionPoint(18);
            return f21;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const v24 = f21();
FuzzerInjectionPoint(21);
        const v26 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(22);
        function f27(a28, a29) {
FuzzerInjectionPoint(23);
            %OptimizeFunctionOnNextCall(v24);
FuzzerInjectionPoint(24);
            v24();
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        v26.toString = f27;
FuzzerInjectionPoint(27);
        class C31 extends Set {

            [v26] = v26;

        }
FuzzerInjectionPoint(30);
        class C33 {

        }
FuzzerInjectionPoint(32);
        new Uint8ClampedArray();
FuzzerInjectionPoint(33);
        function f37(a38, a39, a40) {
FuzzerInjectionPoint(34);
            function f41(a42, a43, a44) {
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            f41.bind();
FuzzerInjectionPoint(37);
            class C46 {

            }
FuzzerInjectionPoint(39);
            C46[512];
FuzzerInjectionPoint(40);
            const v48 = {};
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        f37();
FuzzerInjectionPoint(43);
        %OptimizeFunctionOnNextCall(f37);
FuzzerInjectionPoint(44);
        v18[v19];
FuzzerInjectionPoint(45);
    }
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f17();
FuzzerInjectionPoint(48);
v15.profileEnd();
FuzzerInjectionPoint(49);
new Int8Array(v16);