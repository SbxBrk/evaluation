
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v5 = v2[809];
FuzzerInjectionPoint(4);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
        v8.concat(f7);
FuzzerInjectionPoint(8);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(9);
            [v8[v10]];
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return f7;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7();
FuzzerInjectionPoint(14);
    for (const v15 in "toTimeString") {
FuzzerInjectionPoint(15);
        v15[0].codePointAt(f7);
FuzzerInjectionPoint(16);
        function F18(a20, a21, a22) {
FuzzerInjectionPoint(17);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
            this.f = v15;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        new F18();
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v5;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f3(Uint8Array);
FuzzerInjectionPoint(25);
f3();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(27);
f3();
FuzzerInjectionPoint(28);