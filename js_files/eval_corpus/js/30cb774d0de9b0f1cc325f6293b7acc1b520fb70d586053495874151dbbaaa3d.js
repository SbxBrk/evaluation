
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    let v4 = -663532.7850352083;
FuzzerInjectionPoint(3);
    const v5 = v4++;
FuzzerInjectionPoint(4);
    const v8 = 151 / 151;
FuzzerInjectionPoint(5);
    const v9 = new Uint32Array(128);
FuzzerInjectionPoint(6);
    let v10 = v8 / v8;
FuzzerInjectionPoint(7);
    function f11() {
FuzzerInjectionPoint(8);
        if (v4) {
FuzzerInjectionPoint(9);
            v9[v10] = 42540;
FuzzerInjectionPoint(10);
        } else {
FuzzerInjectionPoint(11);
            const v12 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return v5;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f11();
FuzzerInjectionPoint(21);
    const v14 = v10++;
FuzzerInjectionPoint(22);
    function f15(a16, a17, a18) {
FuzzerInjectionPoint(23);
        function f19(a20, a21) {
FuzzerInjectionPoint(24);
            return a20;
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return f19(3732, v14);
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return v10;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
f3();