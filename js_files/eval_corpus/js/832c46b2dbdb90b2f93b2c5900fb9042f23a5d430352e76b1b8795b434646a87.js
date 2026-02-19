
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1;
FuzzerInjectionPoint(2);
class C2 {

    set a(a4) {
FuzzerInjectionPoint(4);
        const v5 = [-2.220446049250313e-16];
FuzzerInjectionPoint(5);
        const v6 = [a4,v5];
FuzzerInjectionPoint(6);
        const v7 = [v0,v6];
FuzzerInjectionPoint(7);
        ({"length":v0,} = v6);
FuzzerInjectionPoint(8);
        function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(9);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            this.g = a12;
FuzzerInjectionPoint(11);
            this.a = v7;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        new F8(v5, a4, v7, v6);
FuzzerInjectionPoint(14);
        const v15 = new F8(a4, -2.220446049250313e-16, v5, v7);
FuzzerInjectionPoint(15);
        new F8(v7, v15, this, v6);
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
C2.length;
FuzzerInjectionPoint(19);
const v18 = new C2();
FuzzerInjectionPoint(20);
try { v18.constructor(); } catch (e) {}
FuzzerInjectionPoint(21);
new C2();
FuzzerInjectionPoint(22);
const v21 = new C2();
FuzzerInjectionPoint(23);
const v22 = [v0];
FuzzerInjectionPoint(24);
const v23 = [v22,C2];
FuzzerInjectionPoint(25);
try { v23.lastIndexOf(v21); } catch (e) {}
FuzzerInjectionPoint(26);
[v18,C2];
FuzzerInjectionPoint(27);
[602246.6843289239,7.619230590874803];
FuzzerInjectionPoint(28);
const v27 = [-1.38803588474204,-504241.202990912,818.4866380875931];
FuzzerInjectionPoint(29);
let v28;
FuzzerInjectionPoint(30);
try { v28 = v22(v23); } catch (e) {}
FuzzerInjectionPoint(31);
v28 ?? v28;
FuzzerInjectionPoint(32);
v0 >> C2;
FuzzerInjectionPoint(33);
v27[Symbol.match];
FuzzerInjectionPoint(34);
[-1000000.0,2.220446049250313e-16,-2.0,8.162629675670058,-599567.0023150682];
FuzzerInjectionPoint(35);
function f35(a36, a37, a38) {
FuzzerInjectionPoint(36);
    a37 ?? a37;
FuzzerInjectionPoint(37);
    const v42 = {

        ...f35,

        set c(a41) {
FuzzerInjectionPoint(40);
        },

        ...a36,

    };
FuzzerInjectionPoint(43);
    return v42;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f35(f35()).c;