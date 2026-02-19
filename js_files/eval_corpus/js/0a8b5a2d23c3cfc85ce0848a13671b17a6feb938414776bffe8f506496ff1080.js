
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return f1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = ["b","b"];
FuzzerInjectionPoint(5);
const v3 = [v2,v2,v2];
FuzzerInjectionPoint(6);
function f4(a5) {
FuzzerInjectionPoint(7);
    new Int8Array();
FuzzerInjectionPoint(8);
    function f8() {
FuzzerInjectionPoint(9);
        return "b";
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v9 = f8.call;
FuzzerInjectionPoint(12);
    try { v9(f1, v3); } catch (e) {}
FuzzerInjectionPoint(13);
    let v11;
FuzzerInjectionPoint(14);
    try { v11 = v9(); } catch (e) {}
FuzzerInjectionPoint(15);
    v11 ?? v11;
FuzzerInjectionPoint(16);
    arguments.b = arguments;
FuzzerInjectionPoint(17);
    function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(18);
        try { a18(f4, "b", f4, v2); } catch (e) {}
FuzzerInjectionPoint(19);
        class C20 {

        }
FuzzerInjectionPoint(21);
        try { new C20(); } catch (e) {}
FuzzerInjectionPoint(22);
        function F22(a24, a25, a26) {
FuzzerInjectionPoint(23);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
            try { this.constructor(this, F22); } catch (e) {}
FuzzerInjectionPoint(25);
            this.propertyIsEnumerable(C20);
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        const v29 = new F22(f4, a15, C20);
FuzzerInjectionPoint(28);
        const v30 = v29?.unscopables;
FuzzerInjectionPoint(29);
        try { v30(a17, a16, a17); } catch (e) {}
FuzzerInjectionPoint(30);
        return arguments;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f14(f14, f14, a5, f14)[2];
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f4(f1);
FuzzerInjectionPoint(35);
const v35 = f4();
FuzzerInjectionPoint(36);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(37);
f4(v35);