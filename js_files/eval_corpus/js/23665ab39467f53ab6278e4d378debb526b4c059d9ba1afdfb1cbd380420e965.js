
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1562828423,-52363,8,-9007199254740992,-1549804091];
FuzzerInjectionPoint(2);
const v4 = new Float64Array(127);
FuzzerInjectionPoint(3);
const v5 = [255,54063];
FuzzerInjectionPoint(4);
const v6 = v5.__proto__;
FuzzerInjectionPoint(5);
v6.push(v0);
FuzzerInjectionPoint(6);
v6.__proto__ = v4;
FuzzerInjectionPoint(7);
class C9 extends Array {

    1073741823;

    1323 = v5;

    1073741824 = undefined;

}
FuzzerInjectionPoint(12);
const v10 = new C9();
FuzzerInjectionPoint(13);
v10.concat();