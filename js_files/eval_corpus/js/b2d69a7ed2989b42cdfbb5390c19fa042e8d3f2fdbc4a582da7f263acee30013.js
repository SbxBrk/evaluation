
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [9007199254740990n,-23687n,-23687n,9007199254740990n];
FuzzerInjectionPoint(2);
[v3,v3,[-23687n,v3,9007199254740990n,-23687n,v3],411710401n];
FuzzerInjectionPoint(3);
[-569.2036346820975,-5.471386209365388e+307,211402.88617300056];
FuzzerInjectionPoint(4);
[-Infinity,0.19832524227990045,1.7976931348623157e+308,5.0];
FuzzerInjectionPoint(5);
[3.0,-1.0,231599.70518039563,2.2250738585072014e-308,-1.4186747636514428e+308,-919.7652283025845,-5.0,-5.0,-249855.52901087503];
FuzzerInjectionPoint(6);
-2147483647 - -2147483647;
FuzzerInjectionPoint(7);
function f13() {
FuzzerInjectionPoint(8);
    let v14 = 127n;
FuzzerInjectionPoint(9);
    v14++;
FuzzerInjectionPoint(10);
    try {
FuzzerInjectionPoint(11);
        function F16() {
FuzzerInjectionPoint(12);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        const v18 = new F16();
FuzzerInjectionPoint(15);
        const v19 = v18?.__defineGetter__;
FuzzerInjectionPoint(16);
        try { new v19(v18, v14); } catch (e) {}
FuzzerInjectionPoint(17);
        const v21 = /(\p{Script=Greek})/ui;
FuzzerInjectionPoint(18);
        v21.h = v21;
FuzzerInjectionPoint(19);
        Array();
FuzzerInjectionPoint(20);
        const v24 = [3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592];
FuzzerInjectionPoint(21);
        [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(22);
        function f26(a27, a28) {
FuzzerInjectionPoint(23);
            a27 ?? a27;
FuzzerInjectionPoint(24);
            a28 ?? a28;
FuzzerInjectionPoint(25);
            const v31 = { 3: v24 };
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f26();
FuzzerInjectionPoint(28);
        f26();
FuzzerInjectionPoint(29);
        v14.trimEnd();
FuzzerInjectionPoint(30);
    } catch(e35) {
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
try { f13(); } catch (e) {}
FuzzerInjectionPoint(34);
const v37 = f13();
FuzzerInjectionPoint(35);
v37 ?? v37;
FuzzerInjectionPoint(36);
const v39 = f13();
FuzzerInjectionPoint(37);
v39 ?? v39;
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(39);
f13();
FuzzerInjectionPoint(40);