
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [];
FuzzerInjectionPoint(2);
try { v4.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(3);
[4294967297,9007199254740991,1308773362,1073741825,3,-1073741824,9,-2113493042];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        v8 - v8;
FuzzerInjectionPoint(7);
        let v10 = 2;
FuzzerInjectionPoint(8);
        v10++;
FuzzerInjectionPoint(9);
        v10++;
FuzzerInjectionPoint(10);
        const v14 = new Float32Array(v10);
FuzzerInjectionPoint(11);
        v14[1] = v14;
FuzzerInjectionPoint(12);
        v14.toSorted();
FuzzerInjectionPoint(13);
        v8 - v8;
FuzzerInjectionPoint(14);
        const v17 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(15);
        v17.ignoreCase;
FuzzerInjectionPoint(16);
        const v19 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(17);
        const v20 = [1073741824,-536870912];
FuzzerInjectionPoint(18);
        function f21(a22) {
FuzzerInjectionPoint(19);
            const v23 = { a: v17, arguments: v20, a: v19 };
FuzzerInjectionPoint(20);
            return v8;
FuzzerInjectionPoint(21);
        }
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f7;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f7();
FuzzerInjectionPoint(26);
f7();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(28);
f7();
FuzzerInjectionPoint(29);