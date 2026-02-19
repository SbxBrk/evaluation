
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    let v5 = -663532.7850352083;
FuzzerInjectionPoint(7);
    class C6 {

    }
FuzzerInjectionPoint(9);
    function f8(a9) {
FuzzerInjectionPoint(10);
        Int8Array.toString = f0;
FuzzerInjectionPoint(11);
        const v10 = %WasmStruct();
FuzzerInjectionPoint(12);
        1073741824 >>> v5;
FuzzerInjectionPoint(13);
        v5--;
FuzzerInjectionPoint(14);
        --C6;
FuzzerInjectionPoint(15);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C6 });
FuzzerInjectionPoint(16);
        Int32Array[11] = Array;
FuzzerInjectionPoint(17);
        Int32Array[11] **= 256;
FuzzerInjectionPoint(18);
        let v17 = 1542698282;
FuzzerInjectionPoint(19);
        v17--;
FuzzerInjectionPoint(20);
        function f19(a20, a21, a22) {
FuzzerInjectionPoint(21);
            const v25 = Math.min(v17, ~a22);
FuzzerInjectionPoint(22);
            function f26() {
FuzzerInjectionPoint(23);
                return Math;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
            f26.caller = f26;
FuzzerInjectionPoint(26);
            v25 >>> v25;
FuzzerInjectionPoint(27);
        }
FuzzerInjectionPoint(28);
        f19(C6, v5, 1073741824);
FuzzerInjectionPoint(29);
        f19();
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v30 = f8(Array);
FuzzerInjectionPoint(32);
    f8();
FuzzerInjectionPoint(33);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(34);
    const v32 = f8();
FuzzerInjectionPoint(35);
    const v33 = { [v30]: v30 };
FuzzerInjectionPoint(36);
    v5++;
FuzzerInjectionPoint(37);
    const v35 = -v5;
FuzzerInjectionPoint(38);
    const v42 = {

        n(a37, a38, a39, a40) {
FuzzerInjectionPoint(40);
            v3.splice(v35);
FuzzerInjectionPoint(41);
            return v32;
FuzzerInjectionPoint(42);
        },

        [990]: 990,

    };
FuzzerInjectionPoint(45);
    return 990;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f4();
FuzzerInjectionPoint(48);
f4();
FuzzerInjectionPoint(49);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(50);
f4();