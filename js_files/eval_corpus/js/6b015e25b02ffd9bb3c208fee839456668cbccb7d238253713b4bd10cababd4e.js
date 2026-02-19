
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint16Array();
FuzzerInjectionPoint(2);
function f7() {
FuzzerInjectionPoint(3);
    const v10 = {

        set h(a9) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v10;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7();
FuzzerInjectionPoint(10);
class C12 extends f7 {

}
FuzzerInjectionPoint(12);
~-1000000000.0;
FuzzerInjectionPoint(13);
let v15 = -3.0;
FuzzerInjectionPoint(14);
v15--;
FuzzerInjectionPoint(15);
function f19(a20, a21, a22) {
FuzzerInjectionPoint(16);
    const v23 = a21 ?? f19;
FuzzerInjectionPoint(17);
    v23.name = v23;
FuzzerInjectionPoint(18);
    const v24 = v23.prototype;
FuzzerInjectionPoint(19);
    try { v24.constructor("-44590", v24); } catch (e) {}
FuzzerInjectionPoint(20);
    function f27() {
FuzzerInjectionPoint(21);
        return Map;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v31 = {

        [Symbol]() {
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    const v32 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(28);
    const v33 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(29);
    function f35(a36, a37, a38, a39) {
FuzzerInjectionPoint(30);
        return a37;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v40 = f35(v33, -1199707794, v32);
FuzzerInjectionPoint(33);
    Math[-1199707790] = Math;
FuzzerInjectionPoint(34);
    for (let v42 = 0; v42 < 25; v42++) {
FuzzerInjectionPoint(35);
        const v49 = {

            toString(a44, a45, a46, a47) {
FuzzerInjectionPoint(37);
                return "object";
FuzzerInjectionPoint(38);
            },

        };
FuzzerInjectionPoint(40);
        const t39 = {};
FuzzerInjectionPoint(41);
        t39.d = 10;
FuzzerInjectionPoint(42);
        const t41 = {};
FuzzerInjectionPoint(43);
        t41.d = 10;
FuzzerInjectionPoint(44);
        const v52 = {};
FuzzerInjectionPoint(45);
        Math[v40 + v42] = v42;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    const v54 = {};
FuzzerInjectionPoint(48);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(49);
    class C57 {

        static [512] = 16;

    }
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f19();
FuzzerInjectionPoint(54);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(55);
f19();