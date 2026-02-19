
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4.0,3.0,-0.0,-1.0344100238735736e+308,-4.764801434337651,1.7017979452221238e+307,0.17308952599570238,6.742427432994631e+306];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        return f3;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const t6 = f3?.constructor;
FuzzerInjectionPoint(8);
    t6(v0).length;
FuzzerInjectionPoint(9);
    function f7() {
FuzzerInjectionPoint(10);
        return f3;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return v2.fill(f1);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f9(a10) {
FuzzerInjectionPoint(15);
    const v13 = Array(122);
FuzzerInjectionPoint(16);
    const v14 = v13.fill(f9);
FuzzerInjectionPoint(17);
    const v16 = ({ __proto__: v13 }).toLocaleString(f1, v0, v14);
FuzzerInjectionPoint(18);
    return v16.match(v16);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f9.toString = f1;
FuzzerInjectionPoint(21);
try { f9(f1); } catch (e) {}
FuzzerInjectionPoint(22);