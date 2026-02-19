
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [4.0,3.0,-0.0,-1.0344100238735736e+308,-4.764801434337651,1.7017979452221238e+307,0.17308952599570238,6.742427432994631e+306];
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    function f4() {
FuzzerInjectionPoint(7);
        return f4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v5 = f4?.constructor;
FuzzerInjectionPoint(10);
    v5(v1);
FuzzerInjectionPoint(11);
    function f7() {
FuzzerInjectionPoint(12);
        return C0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v8 = v3.fill(f2);
FuzzerInjectionPoint(15);
    %VerifyType(v5);
FuzzerInjectionPoint(16);
    try {
FuzzerInjectionPoint(17);
        C0();
FuzzerInjectionPoint(18);
    } catch(e10) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return v8;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f11(a12) {
FuzzerInjectionPoint(23);
    const v15 = Array(122);
FuzzerInjectionPoint(24);
    v15.fill(f11);
FuzzerInjectionPoint(25);
    const v18 = ({ __proto__: v15 }).toLocaleString();
FuzzerInjectionPoint(26);
    v18.match(v18);
FuzzerInjectionPoint(27);
    return Array;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f11.toString = f2;
FuzzerInjectionPoint(30);
try { f11(); } catch (e) {}