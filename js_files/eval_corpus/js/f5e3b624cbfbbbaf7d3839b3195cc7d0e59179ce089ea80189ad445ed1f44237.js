
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4.0,3.0,-0.0,-1.0344100238735736e+308,-4.764801434337651,1.7017979452221238e+307,0.17308952599570238,6.742427432994631e+306];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    try { v3.some(Float32Array); } catch (e) {}
FuzzerInjectionPoint(5);
    function f5() {
FuzzerInjectionPoint(6);
        return Float32Array;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    f5.name;
FuzzerInjectionPoint(9);
    const v7 = f5?.constructor;
FuzzerInjectionPoint(10);
    const v9 = v7(v1).constructor;
FuzzerInjectionPoint(11);
    try { v9(v7); } catch (e) {}
FuzzerInjectionPoint(12);
    function f11() {
FuzzerInjectionPoint(13);
        return f2;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    const v12 = v3.fill(f2);
FuzzerInjectionPoint(16);
    try { v12.flat(); } catch (e) {}
FuzzerInjectionPoint(17);
    return v12;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
function f14(a15) {
FuzzerInjectionPoint(20);
    const v18 = Array(122);
FuzzerInjectionPoint(21);
    v18.fill(f14);
FuzzerInjectionPoint(22);
    const v20 = { __proto__: v18 };
FuzzerInjectionPoint(23);
    const v21 = v20.toLocaleString(v20, Float32Array, f2, v20);
FuzzerInjectionPoint(24);
    v21.match(v21);
FuzzerInjectionPoint(25);
    return 122;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f14.toString = f2;
FuzzerInjectionPoint(28);
try { f14(); } catch (e) {}
FuzzerInjectionPoint(29);