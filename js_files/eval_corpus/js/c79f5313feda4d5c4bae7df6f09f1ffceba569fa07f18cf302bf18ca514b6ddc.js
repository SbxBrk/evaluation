
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.29320029455058827,169.47044626769048,293.3291998537377,-1.7976931348623157e+308,2.220446049250313e-16,1.7112838441019946e+308,918.5317832226006];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = Date(Date).constructor;
FuzzerInjectionPoint(4);
    class C5 extends v4 {

    }
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0.valueOf = f1;
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    try { (4294967296).toPrecision(v0); } catch (e) {}
FuzzerInjectionPoint(11);
    const v14 = {

        valueOf(a10) {
FuzzerInjectionPoint(13);
            for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(14);
                try { ("toSorted").match(...v12); } catch (e) {}
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            return f1;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v14.valueOf();
FuzzerInjectionPoint(20);
    return v0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f6();
FuzzerInjectionPoint(23);
f6();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(25);
f6();