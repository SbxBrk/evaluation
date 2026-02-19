
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v2[5] = v2;
FuzzerInjectionPoint(5);
    const v3 = v2 >> v2;
FuzzerInjectionPoint(6);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(7);
        const v5 = v2[v4];
FuzzerInjectionPoint(8);
        v5 >> v5;
FuzzerInjectionPoint(9);
        v5 + v5;
FuzzerInjectionPoint(10);
        const v8 = v0--;
FuzzerInjectionPoint(11);
        const v9 = v8 & v8;
FuzzerInjectionPoint(12);
        v9 + v9;
FuzzerInjectionPoint(13);
        [v5];
FuzzerInjectionPoint(14);
        function f12() {
FuzzerInjectionPoint(15);
            return v3;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    function f13(a14) {
FuzzerInjectionPoint(19);
        a14 !== a14;
FuzzerInjectionPoint(20);
        return v3;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f13(v2);
FuzzerInjectionPoint(23);
    const v18 = new Uint8Array(v3, v0, v3);
FuzzerInjectionPoint(24);
    v18.lastIndexOf(v3);
FuzzerInjectionPoint(25);
    return f13();
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);
f1();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);