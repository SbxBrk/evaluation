
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [,,,];
FuzzerInjectionPoint(2);
let v4 = [,[v2,v2,v2,v2,v2]];
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    let v6 = [536870912,4];
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        return f7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    let v8 = v6.flat();
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        const v9 = f7();
FuzzerInjectionPoint(11);
        const v10 = v4[1];
FuzzerInjectionPoint(12);
        const v13 = new Int16Array(5);
FuzzerInjectionPoint(13);
        [v6,Float32Array,f7,v8] = v13;
FuzzerInjectionPoint(14);
        const v15 = [v9];
FuzzerInjectionPoint(15);
        Reflect.apply(v2.forEach, v10, v15);
FuzzerInjectionPoint(16);
        --v4;
FuzzerInjectionPoint(17);
    } catch(e19) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    v8[1];
FuzzerInjectionPoint(20);
    v6 ?? v6;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f5();
FuzzerInjectionPoint(23);
f5();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(25);
f5();
FuzzerInjectionPoint(26);