
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(1).length;
FuzzerInjectionPoint(2);
Int16Array.g = Int16Array;
FuzzerInjectionPoint(3);
function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(4);
    a10[0];
FuzzerInjectionPoint(5);
    a11 ?? a11;
FuzzerInjectionPoint(6);
    const v20 = {

        f: f7,

        [Int32Array]: a8,

        p(a15, a16, a17, a18) {
FuzzerInjectionPoint(10);
            return 1;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v20.a = v20;
FuzzerInjectionPoint(14);
    return a9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
try { Symbol(); } catch (e) {}
FuzzerInjectionPoint(17);
Symbol.for(Symbol);
FuzzerInjectionPoint(18);
f7(256, 256, 1, 1);
FuzzerInjectionPoint(19);
f7 = f7;
FuzzerInjectionPoint(20);
Int32Array[256] = 1;
FuzzerInjectionPoint(21);
Int32Array ?? 1;
FuzzerInjectionPoint(22);
f7(1, 1, 256, 256);
FuzzerInjectionPoint(23);
new Float32Array();
FuzzerInjectionPoint(24);
const v34 = new BigUint64Array();
FuzzerInjectionPoint(25);
function f35() {
FuzzerInjectionPoint(26);
    function f36(a37) {
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f36.toString();
FuzzerInjectionPoint(29);
    f7 * 23588;
FuzzerInjectionPoint(30);
    const v42 = !v34.length;
FuzzerInjectionPoint(31);
    v42 && v42;
FuzzerInjectionPoint(32);
    [0.7804373653393882,9.836116430201336,-71.68981235343733,-391.676198926423,-0.0];
FuzzerInjectionPoint(33);
    ("8xv").normalize();
FuzzerInjectionPoint(34);
    return 23588;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f35();
FuzzerInjectionPoint(37);
f35();
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f35);
FuzzerInjectionPoint(39);
f35();